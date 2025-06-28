// LINT_TAG 5CC1AB0794B479B2A9C92ED8A415DB8121D2E20F40EBCFD3280E3E59B1BE8BC9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class ProgramCodeListRequestDTO extends BaseRequestDTO{
    private String programCode;
    private String programDesc;
    private String appliesToFracas;
    private String useAutogenTraceInRi;
    private String useProgramMrbAppr;
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
    
}
