// LINT_TAG 8527794155C3923BB35CC03ABDF03B8886FED293FC6EA4276C94ECE70AB5AFFE
package com.tiptech.tipqadatamodel.domain;

public class TtQualityAssociationEntityDTO extends DomainBase{
    String itemRelation;
    String OrderType;
    String DocumentType;
    
    
    public String getItemRelation() {
        return itemRelation;
    }
    
    public void setItemRelation(String itemRelation) {
        this.itemRelation = itemRelation;
    }
    
    public String getOrderType() {
        return OrderType;
    }
    
    public void setOrderType(String orderType) {
        OrderType = orderType;
    }
    
    public String getDocumentType() {
        return DocumentType;
    }
    
    public void setDocumentType(String documentType) {
        DocumentType = documentType;
    }
}
