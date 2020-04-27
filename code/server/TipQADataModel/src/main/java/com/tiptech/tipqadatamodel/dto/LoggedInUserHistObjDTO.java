package com.tiptech.tipqadatamodel.dto;

public class LoggedInUserHistObjDTO {
    private String date;
    private Long peak;
    private Long avg;

    public LoggedInUserHistObjDTO() {
    }

    public LoggedInUserHistObjDTO(String date, Long peak, Long avg) {
        this.date = date;
        this.peak = peak;
        this.avg = avg;
    }

    public LoggedInUserHistObjDTO(Object[] obj, String date) {
        this.date = date;
        this.peak = Long.parseLong(((Number) obj[0]).toString());
        this.avg = Long.parseLong(((Number) obj[1]).toString());
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public Long getPeak() {
        return peak;
    }

    public void setPeak(Long peak) {
        this.peak = peak;
    }

    public Long getAvg() {
        return avg;
    }

    public void setAvg(Long avg) {
        this.avg = avg;
    }
}
