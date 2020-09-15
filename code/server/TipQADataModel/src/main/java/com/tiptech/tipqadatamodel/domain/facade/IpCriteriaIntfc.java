// LINT_TAG D964D90426B5A0086DA69993831472D25DCDE6ABC779915A939755B59FC23FB3
package com.tiptech.tipqadatamodel.domain.facade;

public interface IpCriteriaIntfc extends CriteriaIntfc{   
    
    public String getPrvntIfPriorCritIncmp();

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp);
    
    public Long getMinimumDecimalPrecision();
    
    public void setMinimumDecimalPrecision(Long minDecimalPrecision);
    
    public String getFirstarticle();
    
    public void setFirstarticle( String firstarticle );
    
    public Long getSpcCritSn();
    
    public void setSpcCritSn(Long spcCritSn);
    
    public String getMachineCapable();

    public void setMachineCapable(String machineCapable);

    public String getMachineDataRetrievalMethod();

    public void setMachineDataRetrievalMethod(String machineDataRetrievalMethod) ;

    public String getMachineDataDeviceId();

    public void setMachineDataDeviceId(String machineDataDeviceId);
    
    public String getReferenceLocation();
    
    public void setReferenceLocation(String referenceLocation);

    public String getValidateAlphanumVal();

    public void setValidateAlphanumVal(String validateAlphanumVal);

    public String getAlphaNumericTarget();

    public void setAlphaNumericTarget(String alphaNumericTarget);

    public String getConfigurationReportable();

    public void setConfigurationReportable(String configurationReportable);
}

