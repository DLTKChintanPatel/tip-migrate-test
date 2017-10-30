/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class SQMDashboardQuery {
    private String id;
    private String title;
    private String description;
    private String recommendedChartType;
    private String xAxisField;
    private String yAxisField;
    private String seriesField;
    private String sql;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getRecommendedChartType() {
        return recommendedChartType;
    }

    public void setRecommendedChartType(String recommendedChartType) {
        this.recommendedChartType = recommendedChartType;
    }

    public String getxAxisField() {
        return xAxisField;
    }

    public void setxAxisField(String xAxisField) {
        this.xAxisField = xAxisField;
    }

    public String getyAxisField() {
        return yAxisField;
    }

    public void setyAxisField(String yAxisField) {
        this.yAxisField = yAxisField;
    }

    public String getSeriesField() {
        return seriesField;
    }

    public void setSeriesField(String seriesField) {
        this.seriesField = seriesField;
    }

    public String getSql() {
        return sql;
    }

    public void setSql(String sql) {
        this.sql = sql;
    }
}
