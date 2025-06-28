// LINT_TAG F28A25236C73E40E2DCAA59DF6236652DBC067F577BA1EF659582C5F03F6510A

package com.tiptech.tipqadatamodel.dto;


public class GtIssuedToUpdateDTO{
    //GT TOOL Use
    private String toolNum;
    private String gtype;
    private String toolNumStatus;
    private long gtToolUsePk;
    private String locationCode;
    private String factoryCode;
    private String workCenter;
    private String workOrder;
    private String programCode;
    private String commentsOutText;
    
    //GT Master
    private long gtMasterPk;
    
    //Additional fields
    private String location;

    public GtIssuedToUpdateDTO() {
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getToolNumStatus() {
        return toolNumStatus;
    }

    public void setToolNumStatus(String toolNumStatus) {
        this.toolNumStatus = toolNumStatus;
    }

    public long getGtToolUsePk() {
        return gtToolUsePk;
    }

    public void setGtToolUsePk(long gtToolUsePk) {
        this.gtToolUsePk = gtToolUsePk;
    }

    public String getLocationCode() {
        return locationCode;
    }

    public void setLocationCode(String locationCode) {
        this.locationCode = locationCode;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public String getWorkCenter() {
        return workCenter;
    }

    public void setWorkCenter(String workCenter) {
        this.workCenter = workCenter;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getCommentsOutText() {
        return commentsOutText;
    }

    public void setCommentsOutText(String commentsOutText) {
        this.commentsOutText = commentsOutText;
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
    
}
