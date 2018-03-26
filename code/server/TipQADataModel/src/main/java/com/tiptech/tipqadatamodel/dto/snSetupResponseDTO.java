package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SnSetup;

/**
 *
 * @author Anand
 */
public class snSetupResponseDTO extends BaseDTO{
    
    private SnSetup snSetup;

    public SnSetup getSnSetup() {
        return snSetup;
    }

    public void setSnSetup(SnSetup snSetup) {
        this.snSetup = snSetup;
    }
    
}
