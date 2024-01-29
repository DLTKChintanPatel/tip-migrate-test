package com.tiptech.tipqadatamodel.enums;

public enum ItemMasterHoldCheck {
    CLOSEWORKORDER(0), 
    ASSIGNSERIALS(1), 
    COMPLETECONFIGURATION(2),
    DEVICEAPPROVAL(3), 
    ADDLOWERCONFIGURATION(4), 
    INTERNALSERIALS(5), 
    SCANTOSTOCK(6),
    TESTINSPECTION(7), 
    COMPLETEIPINSPECTION(8), 
    COMPLETERIINSPECTION(9), 
    GIVEWARNING(10),
    COMPLETESFEOPERATION(11), 
    BEGINIPINSPECTION(12), 
    BEGINRIINSPECTION(13), 
    BEGINSFEOPERATION(14);

    private final int holdCheck;
    
    private ItemMasterHoldCheck(int value) {
        holdCheck = value;
    }
    
    public int getHoldCheck() {
        return holdCheck;
    }
    
    public static ItemMasterHoldCheck forValue(int value) {
      for (ItemMasterHoldCheck hold: ItemMasterHoldCheck.values()) {
        if (value == hold.getHoldCheck()) {
          return hold;
        }
      }
      return null;
    }
}
