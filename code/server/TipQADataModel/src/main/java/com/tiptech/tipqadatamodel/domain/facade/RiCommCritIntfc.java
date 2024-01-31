package com.tiptech.tipqadatamodel.domain.facade;

/**
 *
 * @author Anand
 */
public interface RiCommCritIntfc extends CommCritIntfc{
    
    public Long getCritSn();

    public void setCritSn(Long critSn);
    
    public Long getMinimumDecimalPrecision();
    
    public void setMinimumDecimalPrecision(Long minDecimalPrecision);
    
}
