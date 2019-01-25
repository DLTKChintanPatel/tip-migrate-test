// LINT_TAG 13FC105581657CB129C6A4D0C87F610FC01ACBEA4A995D2540C6B4672281E401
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
}

