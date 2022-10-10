// LINT_TAG DB8FBF9778624478F082C04897F52DC8BD0D3EAF968101A61701FB18DAAC9608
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

    public String getMachineDataTestName();

    public void setMachineDataTestName(String machineDataTestName);

    public String getProcessCode();

    public void setProcessCode(String processCode);

    public String getAccountability();

    public void setAccountability(String accountability);
}

