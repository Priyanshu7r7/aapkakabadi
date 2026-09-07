package http

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"github.com/aapkakabadi/backend/internal/domain"
)

type ComplaintHandler struct {
	complaintUsecase domain.ComplaintUsecase
}

func NewComplaintHandler(router *gin.RouterGroup, uc domain.ComplaintUsecase) {
	handler := &ComplaintHandler{complaintUsecase: uc}
	
	customerGroup := router.Group("/complaints")
	customerGroup.Use(AuthMiddleware())
	{
		customerGroup.POST("/", handler.FileComplaint)
		customerGroup.GET("/", handler.GetMyComplaints)
	}

	adminGroup := router.Group("/admin/complaints")
	adminGroup.Use(AuthMiddleware(), AdminMiddleware())
	{
		adminGroup.GET("/", handler.GetAll)
		adminGroup.PUT("/:id/status", handler.UpdateStatus)
	}
}

type fileComplaintReq struct {
	PickupID    *string `json:"pickup_id"`
	Description string  `json:"description" binding:"required"`
}

func (h *ComplaintHandler) FileComplaint(c *gin.Context) {
	userID, _ := c.Get("userID")

	var req fileComplaintReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	complaint, err := h.complaintUsecase.FileComplaint(c.Request.Context(), userID.(string), req.PickupID, req.Description)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, complaint)
}

func (h *ComplaintHandler) GetMyComplaints(c *gin.Context) {
	userID, _ := c.Get("userID")

	complaints, err := h.complaintUsecase.GetComplaintsByUser(c.Request.Context(), userID.(string))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, complaints)
}

func (h *ComplaintHandler) GetAll(c *gin.Context) {
	complaints, err := h.complaintUsecase.GetAllComplaints(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, complaints)
}

type updateComplaintStatusReq struct {
	Status string `json:"status" binding:"required"`
}

func (h *ComplaintHandler) UpdateStatus(c *gin.Context) {
	id := c.Param("id")
	var req updateComplaintStatusReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := h.complaintUsecase.UpdateComplaintStatus(c.Request.Context(), id, domain.ComplaintStatus(req.Status))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "status updated"})
}
