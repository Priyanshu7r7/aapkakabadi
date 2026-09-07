package http

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/aapkakabadi/backend/internal/domain"
)

type ScrapTypeHandler struct {
	scrapTypeUsecase domain.ScrapTypeUsecase
}

func NewScrapTypeHandler(router *gin.RouterGroup, uc domain.ScrapTypeUsecase) {
	handler := &ScrapTypeHandler{scrapTypeUsecase: uc}
	
	router.GET("/scrap-types", handler.GetAll)

	adminGroup := router.Group("/admin/scrap-types")
	adminGroup.Use(AuthMiddleware(), AdminMiddleware())
	{
		adminGroup.POST("/", handler.Create)
		adminGroup.PUT("/:id/rate", handler.UpdateRate)
		adminGroup.DELETE("/:id", handler.Delete)
	}
}

type createScrapTypeReq struct {
	Name string  `json:"name" binding:"required"`
	Rate float64 `json:"rate" binding:"required"`
}

func (h *ScrapTypeHandler) Create(c *gin.Context) {
	var req createScrapTypeReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	st, err := h.scrapTypeUsecase.CreateScrapType(c.Request.Context(), req.Name, req.Rate)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, st)
}

func (h *ScrapTypeHandler) GetAll(c *gin.Context) {
	types, err := h.scrapTypeUsecase.GetAllScrapTypes(c.Request.Context())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, types)
}

type updateRateReq struct {
	Rate float64 `json:"rate" binding:"required"`
}

func (h *ScrapTypeHandler) UpdateRate(c *gin.Context) {
	id := c.Param("id")
	var req updateRateReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := h.scrapTypeUsecase.UpdateRate(c.Request.Context(), id, req.Rate)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "rate updated"})
}

func (h *ScrapTypeHandler) Delete(c *gin.Context) {
	id := c.Param("id")
	err := h.scrapTypeUsecase.DeleteScrapType(c.Request.Context(), id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "deleted"})
}
