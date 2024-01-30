// LINT_TAG EFEB2214F8C6C38E553B98D8669F9C812E9D988DCC18A8A27C33560BE9C0F3B7
package com.tiptech.tipqadatamodel.dto;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Date;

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

    public LoggedInUserHistObjDTO(Object[] obj, String dateString) {
        if(obj[0] != null){
            this.peak = Long.parseLong(((Number) obj[0]).toString());
        }
        if(obj[1] != null){
            this.avg = Long.parseLong(((Number) obj[1]).toString());
        }
        if(obj[2] != null && dateString == null){
            DateFormat dateFormat = new SimpleDateFormat("MM-dd-yyyy");
            Date date = (Date) obj[2];
            this.date = dateFormat.format(date);
        } else if (dateString != null) {
            this.date = dateString;
        }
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
