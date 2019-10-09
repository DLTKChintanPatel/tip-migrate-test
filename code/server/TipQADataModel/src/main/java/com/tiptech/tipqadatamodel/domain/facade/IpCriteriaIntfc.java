// LINT_TAG 3B67DDDD2712E3A022CEFF7DD0CAA2D4023C1B2BBF4CDA94E80554C41DB34382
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
}

