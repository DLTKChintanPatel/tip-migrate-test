// LINT_TAG D575C150499783B2FF174E69F886C8B6D5C171AAA082BF5B8718F64E85A14B40
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Paul
 */
public class BinLocationDTO {

    private String binLocationCode;
    private String binLocationCodeDesc;

    public BinLocationDTO() {
    }

    public String getBinLocationCode() {
        return binLocationCode;
    }

    public void setBinLocationCode(String binLocationCode) {
        this.binLocationCode = binLocationCode;
    }

    public String getBinLocationCodeDesc() {
        return binLocationCodeDesc;
    }

    public void setBinLocationCodeDesc(String binLocationCodeDesc) {
        this.binLocationCodeDesc = binLocationCodeDesc;
    }

}
