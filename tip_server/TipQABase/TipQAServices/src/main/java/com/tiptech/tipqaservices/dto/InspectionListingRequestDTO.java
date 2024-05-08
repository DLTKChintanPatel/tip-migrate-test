//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

public class InspectionListingRequestDTO extends UserLoginResponseDTO {

    private long ipRecordPk;
    private long ipsn;
    private String orderNum;
    private String operation;
    private String partNum;
    private Integer stepOrder;
    private Integer subStepOrder;
    private String[] serials;
    private String ipType;
    private Integer lotQty;
    private String location;
    private String factory;
    private String workCenter;
    private String drawingRev;
    private Integer releaseNum;
    private String warehouse;
    private String programCode;
    private String[] processCodes;
    private String commRefNum;
    private String partGroup;
    private String attribute;
    private String inspectionType;

    public InspectionListingRequestDTO() {
        super();
    }
    public String getOrderNum() {
        return orderNum;
    }

    public void setOrderNum(String orderNum) {
        this.orderNum = orderNum;
    }

    public String getOperation() {
        return operation;
    }

    public void setOperation(String operation) {
        this.operation = operation;
    }

    public String getPartNum() {
        return partNum;
    }

    public void setPartNum(String partNum) {
        this.partNum = partNum;
    }

    public Integer getStepOrder() {
        return stepOrder;
    }

    public void setStepOrder(Integer stepOrder) {
        this.stepOrder = stepOrder;
    }

    public Integer getSubStepOrder() {
        return subStepOrder;
    }

    public void setSubStepOrder(Integer subStepOrder) {
        this.subStepOrder = subStepOrder;
    }

    public String[] getSerials() {
        return serials;
    }

    public void setSerials(String[] serials) {
        this.serials = serials;
    }

    public String getIpType() {
        return ipType;
    }

    public void setIpType(String ipType) {
        this.ipType = ipType;
    }

    public Integer getLotQty() {
        if (lotQty == null) {
            setLotQty(0);
        }
        return lotQty;
    }

    public void setLotQty(Integer lotQty) {
        this.lotQty = lotQty;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getFactory() {
        return factory;
    }

    public void setFactory(String factory) {
        this.factory = factory;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getDrawingRev() {
        return drawingRev;
    }

    public void setDrawingRev(String drawingRev) {
        this.drawingRev = drawingRev;
    }

    public Integer getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Integer releaseNum) {
        this.releaseNum = releaseNum;
    }

    public String getWarehouse() {
        return warehouse;
    }

    public void setWarehouse(String warehouse) {
        this.warehouse = warehouse;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String[] getProcessCodes() {
        return processCodes;
    }

    public void setProcessCodes(String[] processCodes) {
        this.processCodes = processCodes;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getPartGroup() {
        return partGroup;
    }

    public void setPartGroup(String partGroup) {
        this.partGroup = partGroup;
    }

    public long getIpRecordPk() {
        return ipRecordPk;
    }

    public void setIpRecordPk(long ipRecordPk) {
        this.ipRecordPk = ipRecordPk;
    }

    public long getIpsn() {
        return ipsn;
    }

    public void setIpsn(long ipsn) {
        this.ipsn = ipsn;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public String getInspectionType() {
        return inspectionType;
    }
    public void setInspectionType(String inspectionType) {
        this.inspectionType = inspectionType;
    }
    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (result && (ipsn == 0)) {
            /**
             * Login ID, Business Unit, order num, operation,
             * step order, sub step order, serials, lot quantity, and 
             * ip type cannot be null.
             * They are mandatory for IP Inspection request. 
             * Login ID has already been validated.
             * Lot Qty must be populated if there are no serial numbers. 
             * InspectionType can be either blank, null, "L", "R", or "E".  First Article "F" is not supported. 
             */
            if ((getBusinessUnit() == null) || (orderNum == null) || (operation == null)
                    || (stepOrder == null) || (subStepOrder == null) //|| (serials == null)
                    || (lotQty == null && (serials == null || serials.length == 0)) || (ipType == null)
                    || ((inspectionType != null) && (!"".equalsIgnoreCase(inspectionType)) && (!"L".equalsIgnoreCase(inspectionType)) && (!"E".equalsIgnoreCase(inspectionType)) && (!"R".equalsIgnoreCase(inspectionType)))) {
                StringBuffer message = new StringBuffer(500)
                        .append("IPInspection request expects a value for the following : ")
                        .append("\nReceived the values :")
                        .append("\nBusiness Unit : " + getBusinessUnit())
                        .append("\nWO Number : " + orderNum)
                        .append("\nOperation : " + operation)
                        .append("\nStep Order : " + stepOrder)
                        .append("\nSub-step order : " + subStepOrder)
                        //.append("\nSerials : " + ((serials != null) ? Arrays.toString(serials) : "null"))
                        .append("\nLot Quantity : " + lotQty)
                        .append("\nIP Type : " + ipType)
                        .append("\nInspection Type : " + inspectionType + ".  Accepted Inspection Type values are L, E, R, null or blank.");
                throw new IllegalArgumentException(message.toString());
            }
            result = true;
        }
        return result;
    }
    
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n ipRecordPk : ")
                .append(this.ipRecordPk)
                .append("/n ipsn : ")
                .append(this.ipsn)
                .append("/n orderNum : ")
                .append(this.orderNum)
                .append("/n operation : ")
                .append(this.operation)
                .append("/n partNum : ")
                .append(this.partNum)
                .append("/n stepOrder : ")
                .append(this.stepOrder)
                .append("/n subStepOrder : ")
                .append(this.subStepOrder)
                .append("/n serials : ")
                .append(this.serials)
                .append("/n ipType : ")
                .append(this.ipType)
                .append("/n lotQty : ")
                .append(this.lotQty)
                .append("/n location : ")
                .append(this.location)
                .append("/n factory : ")
                .append(this.factory)
                .append("/n workCenter : ")
                .append(this.workCenter)
                .append("/n drawingRev : ")
                .append(this.drawingRev)
                .append("/n releaseNum : ")
                .append(this.releaseNum)
                .append("/n warehouse : ")
                .append(this.warehouse)
                .append("/n programCode : ")
                .append(this.programCode)
                .append("/n processCodes : ")
                .append(this.processCodes)
                .append("/n commRefNum : ")
                .append(this.commRefNum)
                .append("/n partGroup : ")
                .append(this.partGroup)
                .append("/n attribute : ")
                .append(this.attribute)
                .append("/n inspectionType : ")
                .append(this.inspectionType);
               
            return strBu.toString(); 
    }
}
