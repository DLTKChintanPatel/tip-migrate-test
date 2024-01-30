// LINT_TAG 53E2470E3B623B4B6E2AAE165CF45B8DD1A0B9054B4F29561DBD81F37B573F9C
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Paul
 */
public class GSetupModule {
    
    private String name;
    private String displayKey;
    private boolean enabled;
    
    public GSetupModule() {}

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDisplayKey() {
        return displayKey;
    }

    public void setDisplayKey(String displayKey) {
        this.displayKey = displayKey;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public void setEnabled(boolean enabled) {
        this.enabled = enabled;
    }
    
    
}
