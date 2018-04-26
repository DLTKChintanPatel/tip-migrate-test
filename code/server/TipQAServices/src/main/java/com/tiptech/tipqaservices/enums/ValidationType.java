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
    
    Off ("O"),        // No validation is performed
    Lookup ("L"),     // Any entry, including blank, will be checked against the appropriate Master table within TIPQA™ and if not found the system will query the user ‘The field you are trying to validate is not on file OK to continue?’. The user can say OK and continue or respond NO and correct the data.
    Validation ("V"), // There must be an input in the data field and it must be accurate when validated against the table or the user cannot continue
    NullAllow ("N"),  // If anything is input in the field it must be correct as validated against the table, however, a blank entry will be acceptable
    Disabled ("D");   // When available, selecting this option will disable use of the specific field and label, treat as "O" for validation rules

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
