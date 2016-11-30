package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.TipQADataModelIF;
import java.lang.reflect.Field;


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

    @Override
    public String toString() {
        StringBuilder strBuilder = new StringBuilder(100);
        strBuilder.append(this.getClass().getCanonicalName());
        strBuilder.append(" STARTS \n");
        strBuilder.append(super.toString());
        Field[] fields = this.getClass().getFields();
        if (fields != null && fields.length > 0) {
            try {
                for (Field field : fields) {
                    strBuilder.append(field.getName());
                    strBuilder.append(" : ");
                    strBuilder.append(field.get(this).toString());
                    strBuilder.append("\n");
                }
            } catch (IllegalArgumentException iae) {
                //do nothing since this method is only for logging
            } catch (IllegalAccessException ex) {
                //do nothing
            }
        }
        strBuilder.append(" ENDS \n");
        return strBuilder.toString();
    }
}
