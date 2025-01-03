package com.tiptech.tipqadatamodel.dto;

public class CteQueryResponseDTO extends BaseDTO {
    private String queryString;
    private String cteName;

    public CteQueryResponseDTO() {
    }

    public CteQueryResponseDTO(String queryString, String cteName) {
        this.queryString = queryString;
        this.cteName = cteName;
    }

    public String getQueryString() {
        return queryString;
    }

    public void setQueryString(String queryString) {
        this.queryString = queryString;
    }

    public String getCteName() {
        return cteName;
    }

    public void setCteName(String cteName) {
        this.cteName = cteName;
    }
}
