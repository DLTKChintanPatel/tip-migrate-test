package com.tiptech.tipqaservices.enums;

public enum AccessPrivilege {
    NoAccess("N"),
    ViewOnly("V"),
    Edit("E");

    private final String shortName;

    AccessPrivilege(String aShortName) {
        shortName = aShortName;
    }

    @Override
    public String toString() {
        return this.shortName;
    }

    public static AccessPrivilege fromString(String text) {
        AccessPrivilege result = NoAccess;
        if (text != null) {
            for (AccessPrivilege type : AccessPrivilege.values()) {
                if (text.equalsIgnoreCase(type.shortName)) {
                    result = type;
                }
            }
        }
        return result;
    }

    public static AccessPrivilege getBestAccess(AccessPrivilege currentAP, AccessPrivilege newAP) {
        //TODO should we handle case where currentAP is null?
        AccessPrivilege result = currentAP;
        if (currentAP != null && newAP != null) {
            if (newAP.compareTo(currentAP) > 0) {
                result = newAP;
            }
        }
        return result;
    }
}
