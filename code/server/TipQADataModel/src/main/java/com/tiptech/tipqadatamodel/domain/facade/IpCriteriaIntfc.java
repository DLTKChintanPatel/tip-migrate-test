package com.tiptech.tipqadatamodel.domain.facade;

import java.math.BigDecimal;
import java.util.Date;

public interface IpCriteriaIntfc extends CriteriaIntfc{   
    
    public String getPrvntIfPriorCritIncmp();

    public void setPrvntIfPriorCritIncmp(String prvntIfPriorCritIncmp);
    
    public Long getMinimumDecimalPrecision();
    
    public void setMinimumDecimalPrecision(Long minDecimalPrecision);
    
    public String getFirstarticle();
    
    public void setFirstarticle( String firstarticle );
}

