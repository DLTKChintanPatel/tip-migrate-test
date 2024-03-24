// LINT_TAG D4A5061B2B6A0B9470FD0F78A4A502201CDBCFABBEA6A8F38618C833AD4FFFCB
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class PoLineClauseCodeRelationDTO {

    private String poNumber;
    private Long poLine;
    private Long releaseNum;
    private Long shipmentNum;
    private String businessUnit;
    private String origBusinessUnit;
    private String clauseCode;
    private String clauseDesc;
    private Long clauseMtsn;
    private Long attachmentGrp;

    public PoLineClauseCodeRelationDTO() {
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public Long getReleaseNum() {
        return releaseNum;
    }

    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }

    public Long getShipmentNum() {
        return shipmentNum;
    }

    public void setShipmentNum(Long shipmentNum) {
        this.shipmentNum = shipmentNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }

    public String getClauseCode() {
        return clauseCode;
    }

    public void setClauseCode(String clauseCode) {
        this.clauseCode = clauseCode;
    }

    public String getClauseDesc() {
        return clauseDesc;
    }

    public void setClauseDesc(String clauseDesc) {
        this.clauseDesc = clauseDesc;
    }

    public Long getClauseMtsn() {
        return clauseMtsn;
    }

    public void setClauseMtsn(Long clauseMtsn) {
        this.clauseMtsn = clauseMtsn;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

//    @Override
//    public String toString() {
//        return "PoLineClauseCodeRelationDTO{" +
//                "poNumber='" + poNumber + '\'' +
//                ", poLine=" + poLine +
//                ", releaseNum=" + releaseNum +
//                ", shipmentNum=" + shipmentNum +
//                ", businessUnit='" + businessUnit + '\'' +
//                ", origBusinessUnit='" + origBusinessUnit + '\'' +
//                ", clauseCode='" + clauseCode + '\'' +
//                ", clauseDesc='" + clauseDesc + '\'' +
//                ", clauseMtsn=" + clauseMtsn +
//                ", attachmentGrp=" + attachmentGrp +
//                '}';
//    }
}
