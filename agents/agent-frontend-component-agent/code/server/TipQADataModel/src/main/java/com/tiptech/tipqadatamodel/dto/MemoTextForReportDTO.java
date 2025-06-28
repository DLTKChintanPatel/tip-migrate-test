// LINT_TAG AAC863310434A3F73044543C5403A1EDA5A0D5B0209C04AD3041FC938DBCC9C9
package com.tiptech.tipqadatamodel.dto;

import net.sf.jasperreports.engine.JasperReport;

import java.awt.image.BufferedImage;
import java.util.Collection;

public class MemoTextForReportDTO {
    private String text;
    private String htmlTable;
    private BufferedImage image;
    private Long customElementId;
    private JasperReport dynamicReport;
    private Collection  dynamicReportData;

    public MemoTextForReportDTO() {

    }

    public MemoTextForReportDTO(BufferedImage image) {
        this.image = image;
    }

    public MemoTextForReportDTO(String text) {
        this.text = text;
    }
    public MemoTextForReportDTO(Long customElementId) {
        this.customElementId = customElementId;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getHtmlTable() {
        return htmlTable;
    }

    public void setHtmlTable(String htmlTable) {
        this.htmlTable = htmlTable;
    }

    public BufferedImage getImage() {
        return image;
    }

    public void setImage(BufferedImage image) {
        this.image = image;
    }

    public Long getCustomElementId() {
        return customElementId;
    }

    public void setCustomElementId(Long customElementId) {
        this.customElementId = customElementId;
    }

    public JasperReport getDynamicReport() {
        return dynamicReport;
    }

    public void setDynamicReport(JasperReport dynamicReport) {
        this.dynamicReport = dynamicReport;
    }

    public Collection getDynamicReportData() {
        return dynamicReportData;
    }

    public void setDynamicReportData(Collection dynamicReportData) {
        this.dynamicReportData = dynamicReportData;
    }
}
