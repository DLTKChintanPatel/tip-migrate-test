package com.tiptech.tipqadatamodel.domain.facade;

import java.math.BigDecimal;
import java.util.Date;

public interface IpCriteriaIntfc extends CriteriaIntfc{
    
    public Long getMinimumDecimalPrecision();
    
    public void setMinimumDecimalPrecision(Long minDecimalPrecision);
}

