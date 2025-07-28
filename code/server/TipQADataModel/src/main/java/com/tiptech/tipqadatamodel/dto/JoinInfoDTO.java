package com.tiptech.tipqadatamodel.dto;

public class JoinInfoDTO {
    private String childTable;
    private String[] parentJoinColumnList;
    private String[] childJoinColumnList;

    public JoinInfoDTO() {

    }
    public JoinInfoDTO(String childTable, String[] childJoinColumnList, String[] parentJoinColumnList) {
        this.childTable = childTable;
        this.parentJoinColumnList = parentJoinColumnList;
        this.childJoinColumnList = childJoinColumnList;
    }


    public String getChildTable() {
        return childTable;
    }

    public void setChildTable(String childTable) {
        this.childTable = childTable;
    }

    public String[] getParentJoinColumnList() {
        return parentJoinColumnList;
    }

    public void setParentJoinColumnList(String[] parentJoinColumnList) {
        this.parentJoinColumnList = parentJoinColumnList;
    }

    public String[] getChildJoinColumnList() {
        return childJoinColumnList;
    }

    public void setChildJoinColumnList(String[] childJoinColumnList) {
        this.childJoinColumnList = childJoinColumnList;
    }

}
