// LINT_TAG 190565582BBF7664436D0C0C87ABA762D389F5293A06C00519A8DA28C2B67A0C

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
public class SaveNcTaskPlanTemplateUpperDTO extends BaseRequestDTO{
    //NcTaskPlanTemplateUpper
    private long ncTaskPlanTemplateUppPk;
    private long templateUlsn;
    private String templateName;
    private String templateDesc;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    
    //Load updated data
    private String LastQueriedTemplateName;
    private String LastQueriedTemplateDesc;

    public long getNcTaskPlanTemplateUppPk() {
        return ncTaskPlanTemplateUppPk;
    }

    public void setNcTaskPlanTemplateUppPk(long ncTaskPlanTemplateUppPk) {
        this.ncTaskPlanTemplateUppPk = ncTaskPlanTemplateUppPk;
    }

    public long getTemplateUlsn() {
        return templateUlsn;
    }

    public void setTemplateUlsn(long templateUlsn) {
        this.templateUlsn = templateUlsn;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public String getTemplateDesc() {
        return templateDesc;
    }

    public void setTemplateDesc(String templateDesc) {
        this.templateDesc = templateDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getLastQueriedTemplateName() {
        return LastQueriedTemplateName;
    }

    public void setLastQueriedTemplateName(String LastQueriedTemplateName) {
        this.LastQueriedTemplateName = LastQueriedTemplateName;
    }

    public String getLastQueriedTemplateDesc() {
        return LastQueriedTemplateDesc;
    }

    public void setLastQueriedTemplateDesc(String LastQueriedTemplateDesc) {
        this.LastQueriedTemplateDesc = LastQueriedTemplateDesc;
    }
    
}
