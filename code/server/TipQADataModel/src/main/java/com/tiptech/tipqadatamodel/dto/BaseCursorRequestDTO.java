// LINT_TAG 4713953BD7A560E6E42D4956DDC1394D7FDAF2B814278EA827DB3230C20C01F4
package com.tiptech.tipqadatamodel.dto;

public class BaseCursorRequestDTO extends BaseRequestDTO {
    private long skipRows;
    private Long takeRows;
    private Boolean requireTotalCount;

    public long getSkipRows() {
        return skipRows;
    }

    public void setSkipRows(long skipRows) {
        this.skipRows = skipRows;
    }

    public Long getTakeRows() {
        return takeRows;
    }

    public void setTakeRows(Long takeRows) {
        this.takeRows = takeRows;
    }

    public Boolean getRequireTotalCount() {
        return requireTotalCount;
    }

    public void setRequireTotalCount(Boolean requireTotalCount) {
        this.requireTotalCount = requireTotalCount;
    }
}
