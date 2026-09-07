package http

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"github.com/aapkakabadi/backend/internal/domain"
)

type PickupHandler struct {
	pickupUsecase domain.PickupUsecase
}

func NewPickupHandler(router *gin.RouterGroup, uc domain.PickupUsecase) {
	handler := &PickupHandler{pickupUsecase: uc}
	
	customerGroup := router.Group("/pickups")
	customerGroup.Use(AuthMiddleware())
	{
		customerGroup.POST("/", handler.SchedulePickup)
		customerGroup.GET("/", handler.GetMyPickups)
		customerGroup.POST("/:id/rate", handler.RatePickup)
	}

	adminGroup := router.Group("/admin/pickups")
	adminGroup.Use(AuthMiddleware(), AdminMiddleware())
	{
		adminGroup.GET("/", handler.GetAllPickups)
		adminGroup.PUT("/:id/status", handler.UpdateStatus)
	}
}

type schedulePickupRequest struct {
	ScrapTypeID    string  `json:"scrap_type_id" binding:"required"`
	ApproxWeightKg float64 `json:"approx_weight_kg" binding:"required"`
	Address        string  `json:"address" binding:"required"`
	PhoneNumber    string  `json:"phone_number" binding:"required"`
	ScheduledDate  string  `json:"scheduled_date" binding:"required"` // YYYY-MM-DD
	TimeSlot       string  `json:"time_slot" binding:"required"`
}

func (h *PickupHandler) SchedulePickup(c *gin.Context) {
	userID, _ := c.Get("userID")

	var req schedulePickupRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	pickup, err := h.pickupUsecase.SchedulePickup(c.Request.Context(), userID.(string), req.ScrapTypeID, req.ApproxWeightKg, req.Address, req.PhoneNumber, req.ScheduledDate, req.TimeSlot)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, pickup)
}

func (h *PickupHandler) GetMyPickups(c *gin.Context) {
	userID, _ := c.Get("userID")

	pickups, err := h.pickupUsecase.GetPickupsByUser(c.Request.Context(), userID.(string))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, pickups)
}

func (h *PickupHandler) GetAllPickups(c *gin.Context) {
	pickups, err := h.pickupUsecase.GetAllPickups(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, pickups)
}

type updatePickupStatusRequest struct {
	Status string `json:"status" binding:"required"`
}

func (h *PickupHandler) UpdateStatus(c *gin.Context) {
	id := c.Param("id")
	var req updatePickupStatusRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := h.pickupUsecase.UpdatePickupStatus(c.Request.Context(), id, domain.PickupStatus(req.Status))
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "status updated"})
}

type ratePickupRequest struct {
	Rating   int    `json:"rating" binding:"required,min=1,max=5"`
	Feedback string `json:"feedback"`
}

func (h *PickupHandler) RatePickup(c *gin.Context) {
	id := c.Param("id")
	userID, _ := c.Get("userID")

	var req ratePickupRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := h.pickupUsecase.RatePickup(c.Request.Context(), id, userID.(string), req.Rating, req.Feedback)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "pickup rated successfully"})
}
