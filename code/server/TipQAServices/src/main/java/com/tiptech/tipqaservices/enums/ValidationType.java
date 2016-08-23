/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.enums;

/**
 *
 * @author lgh
 */
public enum ValidationType {
    
    Off ("O"), 
    Lookup ("L"), 
    Validation ("V"), 
    NullAllow ("N");  
    
    private String shortName;
    
    ValidationType(String aShortName) {
        shortName = aShortName;
    }
    
  public String getText() {
    return this.shortName;
  }

  public static ValidationType fromString(String text) {
    if (text != null) {
      for (ValidationType type: ValidationType.values()) {
        if (text.equalsIgnoreCase(type.shortName)) {
          return type;
        }
      }
    }
    return Off; //lgh: default value
  }
    
}
