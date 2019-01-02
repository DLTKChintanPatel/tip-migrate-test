// LINT_TAG CF73BFA59A066E3AFEDBD8B1C46F8CEF64A5B3B63B22975A44BCA8B4A31B4461
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author mwi
 */
public class DbUtilitiesViewsDTO {
    private String viewName;
    private String viewText;
            
    public DbUtilitiesViewsDTO(Object[] element) {
        this.viewName = (String)element[0];
        this.viewText = (String)element[1];
    } 

    public String getViewName() {
        return viewName;
    }

    public void setViewName(String viewName) {
        this.viewName = viewName;
    }

    public String getViewText() {
        return viewText;
    }

    public void setViewText(String viewText) {
        this.viewText = viewText;
    }
    
    @Override
    public String toString() {
        return viewName + "|" + viewText;
    }
}
