// LINT_TAG 317FB5187497615A08D679C239C9B580B68F712C4C87BCC6527AD2F79F21844E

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
public class SaveCaTaskPlanTemplateUpperDTO extends BaseRequestDTO{
    //CaTaskPlanTemplateUpper
    private long caTaskPlanTemplateUppPk;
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

    public long getCaTaskPlanTemplateUppPk() {
        return caTaskPlanTemplateUppPk;
    }

    public void setCaTaskPlanTemplateUppPk(long caTaskPlanTemplateUppPk) {
        this.caTaskPlanTemplateUppPk = caTaskPlanTemplateUppPk;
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
