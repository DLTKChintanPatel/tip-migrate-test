package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GDefectCodes;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

public class DefectCodeDTO{
    private Long gDefectCodesPk;
    private String defectCode;
    private String defLongDesc;
    private String rStatus;
    private String excludeFromDpm;
    private String businessUnit;
    private String appliesToFracas;
    private String appliesToNc;
    private String appliesToSn;
    private String forceFailChain;
    private String componentDefect;
    private String assembly;
    private String operErrorDefect;
    private String forceNcCreation;
    private String appliesToSpr;
    private String useForExcessiveRework;
    private String useForExcessiveDelidding;
    private String appliesToIp;
    private String forceCompDetails;
    private String appliesToCh;

    public DefectCodeDTO(GDefectCodes gDefectCode){
        this.gDefectCodesPk = gDefectCode.getGDefectCodesPk();
        this.defectCode = gDefectCode.getDefectCode();
        this.defLongDesc = gDefectCode.getDefLongDesc();
        this.rStatus = gDefectCode.getRStatus();
        this.excludeFromDpm = gDefectCode.getExcludeFromDpm();
        this.businessUnit = gDefectCode.getBusinessUnit();
        this.appliesToFracas = gDefectCode.getAppliesToFracas();
        this.appliesToNc = gDefectCode.getAppliesToNc();
        this.appliesToSn = gDefectCode.getAppliesToSn();
        this.forceFailChain = gDefectCode.getForceFailChain();
        this.componentDefect = gDefectCode.getComponentDefect();
        this.assembly = gDefectCode.getAssembly();
        this.operErrorDefect = gDefectCode.getOperErrorDefect();
        this.forceNcCreation = gDefectCode.getForceNcCreation();
        this.appliesToSpr = gDefectCode.getAppliesToSpr();
        this.useForExcessiveRework = gDefectCode.getUseForExcessiveRework();
        this.useForExcessiveDelidding = gDefectCode.getUseForExcessiveDelidding();
        this.appliesToIp = gDefectCode.getAppliesToIp();
        this.forceCompDetails = gDefectCode.getForceCompDetails();
        this.appliesToCh = gDefectCode.getAppliesToCh();
    }
    
    public Long getgDefectCodesPk(){
        return gDefectCodesPk;
    }

    public void setgDefectCodesPk(Long gDefectCodesPk){
        this.gDefectCodesPk = gDefectCodesPk;
    }

    public String getDefectCode(){
        return defectCode;
    }

    public void setDefectCode(String defectCode){
        this.defectCode = defectCode;
    }

    public String getDefLongDesc(){
        return defLongDesc;
    }

    public void setDefLongDesc(String defLongDesc){
        this.defLongDesc = defLongDesc;
    }

    public String getrStatus(){
        return rStatus;
    }

    public void setrStatus(String rStatus){
        this.rStatus = rStatus;
    }

    public String getExcludeFromDpm(){
        return excludeFromDpm;
    }

    public void setExcludeFromDpm(String excludeFromDpm){
        this.excludeFromDpm = excludeFromDpm;
    }

    public String getBusinessUnit(){
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit){
        this.businessUnit = businessUnit;
    }

    public String getAppliesToFracas(){
        return appliesToFracas;
    }

    public void setAppliesToFracas(String appliesToFracas){
        this.appliesToFracas = appliesToFracas;
    }

    public String getAppliesToNc(){
        return appliesToNc;
    }

    public void setAppliesToNc(String appliesToNc){
        this.appliesToNc = appliesToNc;
    }

    public String getAppliesToSn(){
        return appliesToSn;
    }

    public void setAppliesToSn(String appliesToSn){
        this.appliesToSn = appliesToSn;
    }

    public String getForceFailChain(){
        return forceFailChain;
    }

    public void setForceFailChain(String forceFailChain){
        this.forceFailChain = forceFailChain;
    }

    public String getComponentDefect(){
        return componentDefect;
    }

    public void setComponentDefect(String componentDefect){
        this.componentDefect = componentDefect;
    }

    public String getAssembly(){
        return assembly;
    }

    public void setAssembly(String assembly){
        this.assembly = assembly;
    }

    public String getOperErrorDefect(){
        return operErrorDefect;
    }

    public void setOperErrorDefect(String operErrorDefect){
        this.operErrorDefect = operErrorDefect;
    }

    public String getForceNcCreation(){
        return forceNcCreation;
    }

    public void setForceNcCreation(String forceNcCreation){
        this.forceNcCreation = forceNcCreation;
    }

    public String getAppliesToSpr(){
        return appliesToSpr;
    }

    public void setAppliesToSpr(String appliesToSpr){
        this.appliesToSpr = appliesToSpr;
    }

    public String getUseForExcessiveRework(){
        return useForExcessiveRework;
    }

    public void setUseForExcessiveRework(String useForExcessiveRework){
        this.useForExcessiveRework = useForExcessiveRework;
    }

    public String getUseForExcessiveDelidding(){
        return useForExcessiveDelidding;
    }

    public void setUseForExcessiveDelidding(String useForExcessiveDelidding){
        this.useForExcessiveDelidding = useForExcessiveDelidding;
    }

    public String getAppliesToIp(){
        return appliesToIp;
    }

    public void setAppliesToIp(String appliesToIp){
        this.appliesToIp = appliesToIp;
    }

    public String getForceCompDetails(){
        return forceCompDetails;
    }

    public void setForceCompDetails(String forceCompDetails){
        this.forceCompDetails = forceCompDetails;
    }

    public String getAppliesToCh(){
        return appliesToCh;
    }

    public void setAppliesToCh(String appliesToCh){
        this.appliesToCh = appliesToCh;
    }
    
}
