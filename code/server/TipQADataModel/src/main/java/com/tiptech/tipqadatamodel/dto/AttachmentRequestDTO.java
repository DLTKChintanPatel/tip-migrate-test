// LINT_TAG 16147DDE4DD61149D934C97B46EA8901121BE463EA07685A4774514D080123FD
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.lang.reflect.Field;
import java.util.List;
import static java.util.Objects.isNull;


/**
 *
 * @author rjw
 */
public class AttachmentRequestDTO implements TipQADataModelIF {
    private String moduleType;
    private String rStatus;
    private String businessUnit;
    private long atSn;
    private long atRev;
    private long attachmentGrp;
    //rjs: added for Concatenated views
    private List<Long> attachmentGrpList;
    
    private Long dmsn;
    private String docRev;
    private String dmsnBusinessUnit;
    private Long page;
    private boolean definitionOnly;
    private boolean dmOnly;

    public AttachmentRequestDTO(String moduleType, String rStatus, long attachmentGrp, String businessUnit) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.attachmentGrp = attachmentGrp;
        this.businessUnit = businessUnit;
    }

    public AttachmentRequestDTO(String moduleType, String rStatus, String businessUnit, long atSn, long atRev) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.atSn = atSn;
        this.atRev = atRev;
    }

    public AttachmentRequestDTO(String moduleType, String rStatus, String businessUnit, long attachmentGrp, boolean dmOnly) {
        this.moduleType = moduleType;
        this.rStatus = rStatus;
        this.businessUnit = businessUnit;
        this.attachmentGrp = attachmentGrp;
        this.dmOnly = dmOnly;
    }

    public AttachmentRequestDTO() {
    }

    public List<Long> getAttachmentGrpList() {
        return attachmentGrpList;
    }

    public void setAttachmentGrpList(List<Long> attachmentGrpList) {
        this.attachmentGrpList = attachmentGrpList;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public long getAtSn() {
        return atSn;
    }

    public void setAtSn(long atSn) {
        this.atSn = atSn;
    }

    public long getAtRev() {
        return atRev;
    }

    public void setAtRev(long atRev) {
        this.atRev = atRev;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }
 
    public AttachmentRequestDTO clone() {
        AttachmentRequestDTO clone = new AttachmentRequestDTO();
        clone.setAtRev(this.getAtRev());
        clone.setAtSn(this.getAtSn());
        clone.setAttachmentGrp(this.getAttachmentGrp());
        clone.setBusinessUnit(this.getBusinessUnit());
        clone.setModuleType(this.getModuleType());
        clone.setrStatus(this.getrStatus());
        return clone;
    }
    
    public boolean validate() throws Exception {
        boolean result;// = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Attachment request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    public Long getDmsn() {
        return dmsn == null ? 0L : dmsn;
    }

    public void setDmsn(Long dmsn) {
        this.dmsn = dmsn == null ? 0L : dmsn;
    }

    public String getDocRev() {
        return docRev;
    }

    public void setDocRev(String docRev) {
        this.docRev = docRev;
    }

    public String getDmsnBusinessUnit() {
        return dmsnBusinessUnit;
    }

    public void setDmsnBusinessUnit(String dmsnBusinessUnit) {
        this.dmsnBusinessUnit = dmsnBusinessUnit;
    }

    public Long getPage() {
        return page;
    }

    public void setPage(Long page) {
        this.page = page;
    }

    @Override
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        for (Field field : this.getClass().getDeclaredFields()){
            try {
                field.setAccessible(true);
                strBuilder.append(field.getName());
                strBuilder.append(" : ");
                if (!isNull(field.get(this))){
                    strBuilder.append(field.get(this).toString());
                } else {
                    strBuilder.append("null");
                }
                strBuilder.append("\n");
            } catch (IllegalArgumentException | IllegalAccessException e) {
                //do nothing since this method is only for logging
            }
        }
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }

    public boolean isDefinitionOnly() {
        return definitionOnly;
    }

    public void setDefinitionOnly(boolean definitionOnly) {
        this.definitionOnly = definitionOnly;
    }

    public boolean isDmOnly() {
        return dmOnly;
    }

    public void setDmOnly(boolean dmOnly) {
        this.dmOnly = dmOnly;
    }
//    @Override
//    public String toString(){
//        StringBuilder strBu = new StringBuilder(100)
//                .append("Class : ")
//                .append(getClass().getCanonicalName())
//                .append("/n moduleType : ")
//                .append(this.moduleType)
//                .append("/n rStatus : ")
//                .append(this.rStatus)
//                .append("/n businessUnit : ")
//                .append(this.businessUnit)
//                .append("/n atSn : ")
//                .append(this.atSn)
//                .append("/n atRev : ")
//                .append(this.atRev)
//                .append("/n attachmentGrp : ")
//                .append(this.attachmentGrp);
//        
//            return strBu.toString(); 
//    }
}
