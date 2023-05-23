// LINT_TAG 5381F10193BBBCED121D4661AD548F2A9AC5222747E80C89C45BB2A0A0CABD11
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ConditionalOperation extends DomainBase {

    private ConditionalOperationId conditionalOperationId;
    private String id;
    private String displayKey;
    private String opGroupName;
    private String valueType;
    private String valueAllowed;

    public ConditionalOperation() {
        this.conditionalOperationId = new ConditionalOperationId();
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
        this.conditionalOperationId.setId(id);
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public String getOpGroupName() {
        return opGroupName;
    }

    public void setOpGroupName(String opGroupName) {
        this.opGroupName = opGroupName;
        this.conditionalOperationId.setOpGroupName(opGroupName);
    }

    public String getValueType() {
        return valueType;
    }

    public void setValueType(String valueType) {
        this.valueType = valueType;
    }

    public String getValueAllowed() {
        return valueAllowed;
    }

    public void setValueAllowed(String valueAllowed) {
        this.valueAllowed = valueAllowed;
    }

    public ConditionalOperationId getConditionalOperationId() {
        return conditionalOperationId;
    }

    public void setConditionalOperationId(ConditionalOperationId conditionalOperationId) {
        this.conditionalOperationId = conditionalOperationId;
        this.id = this.conditionalOperationId.getId();
        this.opGroupName = this.conditionalOperationId.getOpGroupName();
    }
}
