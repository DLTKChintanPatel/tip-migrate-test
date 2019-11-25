// LINT_TAG 44392C871D89B606B638DAD670F8BB6FBA4B343DD45781FF399DBE0D10813624
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class TmSurveyFreqExt extends DomainBase {
    
    private long tmSurveyFreqPk;
    private String revisedBy;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateRevised;
    
    @JsonIgnore
    private TmSurveyFreq tmSurveyFreq;

    public long getTmSurveyFreqPk() {
        return tmSurveyFreqPk;
    }

    public void setTmSurveyFreqPk(long tmSurveyFreqPk) {
        this.tmSurveyFreqPk = tmSurveyFreqPk;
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

    public TmSurveyFreq getTmSurveyFreq() {
        return tmSurveyFreq;
    }

    public void setTmSurveyFreq(TmSurveyFreq tmSurveyFreq) {
        this.tmSurveyFreq = tmSurveyFreq;
    }
}
