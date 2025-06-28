// LINT_TAG 5104DA9AFDC7D725037AB267E33AE150C4BD9F9A4050D11BCD43EBB047E85589
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class ProgramCodeAccessLoginIdDTO {
    private long gProgramCodeRelPk;
    private String programCode;
    private String programDesc;
    private String appliesToFracas;
    private String useAutogenTraceInRi;
    private String useProgramMrbAppr;
    private String revisedBy;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateRevised;

    public ProgramCodeAccessLoginIdDTO(Object[] row) {
        this.gProgramCodeRelPk = ((BigDecimal) row[0]).longValue();
        this.programCode = (String) row[1];
        this.programDesc = (String) row[2];
        this.appliesToFracas = (String) row[3];
        this.useAutogenTraceInRi = (String) row[4];
        this.useProgramMrbAppr = (String) row[5];
        this.revisedBy = (String) row[6];
        this.dateRevised = (Date) row[7];
    }

    public long getgProgramCodeRelPk() {
        return gProgramCodeRelPk;
    }

    public void setgProgramCodeRelPk(long gProgramCodeRelPk) {
        this.gProgramCodeRelPk = gProgramCodeRelPk;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getProgramDesc() {
        return programDesc;
    }

    public void setProgramDesc(String programDesc) {
        this.programDesc = programDesc;
    }

    public String getAppliesToFracas() {
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas) {
        this.appliesToFracas = appliesToFracas;
    }

    public String getUseAutogenTraceInRi() {
        return useAutogenTraceInRi;
    }

    public void setUseAutogenTraceInRi(String useAutogenTraceInRi) {
        this.useAutogenTraceInRi = useAutogenTraceInRi;
    }

    public String getUseProgramMrbAppr() {
        return useProgramMrbAppr;
    }

    public void setUseProgramMrbAppr(String useProgramMrbAppr) {
        this.useProgramMrbAppr = useProgramMrbAppr;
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
}
