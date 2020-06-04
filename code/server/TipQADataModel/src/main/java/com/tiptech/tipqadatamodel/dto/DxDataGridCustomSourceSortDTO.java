// LINT_TAG 6F312A973AC99145C3B06D4501DBFD12D33D82CB7332B2DE216BB71E50BFDC35
package com.tiptech.tipqadatamodel.dto;

public class DxDataGridCustomSourceSortDTO {
    private String selector;
    private boolean desc;

    public DxDataGridCustomSourceSortDTO() {
    }

    public DxDataGridCustomSourceSortDTO(String selector, boolean desc) {
        this.selector = selector;
        this.desc = desc;
    }

    public String getSelector() {
        return selector;
    }

    public void setSelector(String selector) {
        this.selector = selector;
    }

    public boolean isDesc() {
        return desc;
    }

    public void setDesc(boolean desc) {
        this.desc = desc;
    }
}
