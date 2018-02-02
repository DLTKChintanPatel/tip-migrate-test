package com.tiptech.tipqaservices.dto;

/**
 *
 * @author rjw
 */
public class SerialNumberRangeRequestDTO {
    private String startingSerial;
    private String endingSerial;
    private String serialPattern;
    private Integer quantity;

    public String getStartingSerial() {
        return startingSerial;
    }

    public void setStartingSerial(String startingSerial) {
        this.startingSerial = startingSerial;
    }

    public String getEndingSerial() {
        return endingSerial;
    }

    public void setEndingSerial(String endingSerial) {
        this.endingSerial = endingSerial;
    }

    public String getSerialPattern() {
        return serialPattern;
    }

    public void setSerialPattern(String serialPattern) {
        this.serialPattern = serialPattern;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
