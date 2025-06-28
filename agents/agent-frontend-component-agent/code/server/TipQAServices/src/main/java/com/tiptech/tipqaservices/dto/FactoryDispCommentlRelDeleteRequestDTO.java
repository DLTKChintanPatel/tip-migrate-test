// LINT_TAG DA09F4A2685BC05A274ACB48B10F26F33367E05F6EA05B084C2DFB91AC2327FC

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class FactoryDispCommentlRelDeleteRequestDTO extends BaseRequestDTO {
    private long ncStdDspToFctPk;
    private String factoryCode;

    public long getNcStdDspToFctPk() {
        return ncStdDspToFctPk;
    }

    public void setNcStdDspToFctPk(long ncStdDspToFctPk) {
        this.ncStdDspToFctPk = ncStdDspToFctPk;
    }

    public String getFactoryCode() {
        return factoryCode;
    }

    public void setFactoryCode(String factoryCode) {
        this.factoryCode = factoryCode;
    }

}
