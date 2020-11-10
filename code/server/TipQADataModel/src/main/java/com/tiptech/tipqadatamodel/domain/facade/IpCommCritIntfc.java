// LINT_TAG 60D71342C9ACD87ABB709066DB0530BE0F280D3CC4623170C912E6CF3088323F
package com.tiptech.tipqadatamodel.domain.facade;

import java.math.BigDecimal;
import java.util.Date;

public interface IpCommCritIntfc extends CommCritIntfc {
    
    public long getCritSn();

    public void setCritSn(long critSn);
    
    public Long getCritCodeOrder();  //Populated by common criteria relationship display order. 

    public void setCritCodeOrder(Long critCodeOrder);
    
    public Date getDateExpires();

    public void setDateExpires(Date dateExpires);
    
    public String getQuantityType();

    public void setQuantityType(String quantityType);
    
    public String getFrequencyType();

    public void setFrequencyType(String frequencyType);

    public Long getFrequency();

    public void setFrequency(Long frequency);
    
    public String getPrvntIfPriorCritIncmp();

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp);
    
    public BigDecimal getQuantity();

    public void setQuantity(BigDecimal quantity);

    public Date getDateNextLoad();

    public void setDateNextLoad(Date dateNextLoad);

    public BigDecimal getQuantityCount();

    public void setQuantityCount(BigDecimal quantityCount);
    
    public String getPeriodType();

    public void setPeriodType(String periodType);
    
    public Long getMinimumDecimalPrecision();
    
    public void setMinimumDecimalPrecision(Long minDecimalPrecision);
    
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

    public String getMachineDataTestName();

    public void setMachineDataTestName(String machineDataTestName);
}
