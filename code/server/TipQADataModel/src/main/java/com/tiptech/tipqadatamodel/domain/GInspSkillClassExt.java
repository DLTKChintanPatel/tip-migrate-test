// LINT_TAG E04174412D7B87522720D788036B3E7AFDF93DDBC780DDE17F384B2BA4B16CDD
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class GInspSkillClassExt extends DomainBase {
    
    private long GInspSkillClassPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    
    @JsonIgnore
    private GInspSkillClass gInspSkillClass;

    public long getGInspSkillClassPk() {
        return GInspSkillClassPk;
    }

    public void setGInspSkillClassPk(long GInspSkillClassPk) {
        this.GInspSkillClassPk = GInspSkillClassPk;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public GInspSkillClass getgInspSkillClass() {
        return gInspSkillClass;
    }

    public void setgInspSkillClass(GInspSkillClass gInspSkillClass) {
        this.gInspSkillClass = gInspSkillClass;
    } 
}
