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
    
    public String getValidateAlphanumVal();

    public void setValidateAlphanumVal(String validate);

    public String getAlphaNumericTarget();

    public void setAlphaNumericTarget(String alphaNumericTarget);
    
    public Long getReviewCommentsMtsn();
    
    public void setReviewCommentsMtsn(Long reviewCommentsMtsn);
}
