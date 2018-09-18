package com.tiptech.tipqadatamodel.domain;

/**
 *
 * @author Paul
 */
public class ConditionalField implements java.io.Serializable {
    private String id;
    private String moduleType;
    private String displayKey;
    private int displayOrder;
    private String opGroupName;
    
    public ConditionalField() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }

    public void setDisplayOrder(int displayOrder) {
        this.displayOrder = displayOrder;
    }

    public String getOpGroupName() {
        return opGroupName;
    }

    public void setOpGroupName(String opGroupName) {
        this.opGroupName = opGroupName;
    }
    
    
}
