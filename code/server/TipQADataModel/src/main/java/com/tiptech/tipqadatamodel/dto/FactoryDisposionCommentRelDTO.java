// LINT_TAG 1A1C96B130F153C1A9DA37E51155F5FBB4964D0C16E591C7BD8B872F34006AA8

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Anand
 */
public class FactoryDisposionCommentRelDTO {
    private long ncStdDspToFctPk;
    private long uniquesn;
    private String shortDesc;
    private String factoryCode;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private String businessUnit;
    private String origBusinessUnit;
    private Long standDispMtsn;
    private long attachmentGrp;
    private String memoText;
    private boolean textEdited;
            

    public long getNcStdDspToFctPk() {
        return ncStdDspToFctPk;
    }

    public void setNcStdDspToFctPk(long ncStdDspToFctPk) {
        this.ncStdDspToFctPk = ncStdDspToFctPk;
    }

    public long getUniquesn() {
        return uniquesn;
    }

    public void setUniquesn(long uniquesn) {
        this.uniquesn = uniquesn;
    }

    public String getShortDesc() {
        return shortDesc;
    }

    public void setShortDesc(String shortDesc) {
        this.shortDesc = shortDesc;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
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

    public Long getStandDispMtsn() {
        return standDispMtsn;
    }

    public void setStandDispMtsn(Long standDispMtsn) {
        this.standDispMtsn = standDispMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getMemoText() {
        return memoText;
    }

    public void setMemoText(String memoText) {
        this.memoText = memoText;
    }

    public boolean isTextEdited() {
        return textEdited;
    }

    public void setTextEdited(boolean textEdited) {
        this.textEdited = textEdited;
    }
    
}
