package com.tiptech.tipqadatamodel.domain;

public class NcDetailPop12 extends DomainBase {
    private String businessUnit;
    private String reliabilityComments;
    private String dateCode;
    private String faultCorrected;
    private long line;
    private String lotCodeSerialNumber;
    private String manufacturer;
    private String mfrPartNumber;
    private long ncDetailPop12Pk;
    private String letter;
    private long ncsn;
    private String componentPartNumber;
    private String partsListFindNumber;
    private long popupId12;
    private Long quantity;
    private String refDesignation;

    // non-DB field
    private String letterAndLine;

    public NcDetailPop12() {}

    public NcDetailPop12(String businessUnit, String reliabilityComments, String dateCode, String faultCorrected, long line, String lotCodeSerialNumber, String manufacturer, String mfrPartNumber, long ncDetailPop12Pk, String letter, long ncsn, String componentPartNumber, String partsListFindNumber, long popupId12, Long quantity, String refDesignation) {
        this.businessUnit = businessUnit;
        this.reliabilityComments = reliabilityComments;
        this.dateCode = dateCode;
        this.faultCorrected = faultCorrected;
        this.line = line;
        this.lotCodeSerialNumber = lotCodeSerialNumber;
        this.manufacturer = manufacturer;
        this.mfrPartNumber = mfrPartNumber;
        this.ncDetailPop12Pk = ncDetailPop12Pk;
        this.letter = letter;
        this.ncsn = ncsn;
        this.componentPartNumber = componentPartNumber;
        this.partsListFindNumber = partsListFindNumber;
        this.popupId12 = popupId12;
        this.quantity = quantity;
        this.refDesignation = refDesignation;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReliabilityComments() {
        return reliabilityComments;
    }

    public void setReliabilityComments(String reliabilityComments) {
        this.reliabilityComments = reliabilityComments;
    }

    public String getDateCode() {
        return dateCode;
    }

    public void setDateCode(String dateCode) {
        this.dateCode = dateCode;
    }

    public String getFaultCorrected() {
        return faultCorrected;
    }

    public void setFaultCorrected(String faultCorrected) {
        this.faultCorrected = faultCorrected;
    }

    public long getLine() {
        return line;
    }

    public void setLine(long line) {
        this.line = line;
    }

    public String getLotCodeSerialNumber() {
        return lotCodeSerialNumber;
    }

    public void setLotCodeSerialNumber(String lotCodeSerialNumber) {
        this.lotCodeSerialNumber = lotCodeSerialNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public String getMfrPartNumber() {
        return mfrPartNumber;
    }

    public void setMfrPartNumber(String mfrPartNumber) {
        this.mfrPartNumber = mfrPartNumber;
    }

    public long getNcDetailPop12Pk() {
        return ncDetailPop12Pk;
    }

    public void setNcDetailPop12Pk(long ncDetailPop12Pk) {
        this.ncDetailPop12Pk = ncDetailPop12Pk;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getComponentPartNumber() {
        return componentPartNumber;
    }

    public void setComponentPartNumber(String componentPartNumber) {
        this.componentPartNumber = componentPartNumber;
    }

    public String getPartsListFindNumber() {
        return partsListFindNumber;
    }

    public void setPartsListFindNumber(String partsListFindNumber) {
        this.partsListFindNumber = partsListFindNumber;
    }

    public long getPopupId12() {
        return popupId12;
    }

    public void setPopupId12(long popupId12) {
        this.popupId12 = popupId12;
    }

    public Long getQuantity() {
        return quantity;
    }

    public void setQuantity(Long quantity) {
        this.quantity = quantity;
    }

    public String getRefDesignation() {
        return refDesignation;
    }

    public void setRefDesignation(String refDesignation) {
        this.refDesignation = refDesignation;
    }

    public String getLetterAndLine() {
        return letter+line;
    }
}