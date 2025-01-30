package com.tiptech.migratesrattachment;

public class AttachmentGroupState {
    private String oldBusinessUnit;
    private long lastGroup;
    private long lastAtSn;
    private long nextAtSn;
    private long nextGroup;
    private long lastAtRev;

    public AttachmentGroupState(String oldBusinessUnit, long lastAtSn, long lastGroup, long nextAtSn, long nextGroup, long lastAtRev) {
        this.oldBusinessUnit = oldBusinessUnit;
        this.lastAtSn = lastAtSn;
        this.lastGroup = lastGroup;
        this.nextAtSn = nextAtSn;
        this.nextGroup = nextGroup;
        this.lastAtRev = lastAtRev;
    }

    public String getOldBusinessUnit() {
        return oldBusinessUnit;
    }

    public void setOldBusinessUnit(String oldBusinessUnit) {
        this.oldBusinessUnit = oldBusinessUnit;
    }

    public long getLastGroup() {
        return lastGroup;
    }

    public void setLastGroup(long lastGroup) {
        this.lastGroup = lastGroup;
    }

    public long getLastAtSn() {
        return lastAtSn;
    }

    public void setLastAtSn(long lastAtSn) {
        this.lastAtSn = lastAtSn;
    }

    public long getNextAtSn() {
        return nextAtSn;
    }

    public void setNextAtSn(long nextAtSn) {
        this.nextAtSn = nextAtSn;
    }

    public long getNextGroup() {
        return nextGroup;
    }

    public void setNextGroup(long nextGroup) {
        this.nextGroup = nextGroup;
    }

    public long getLastAtRev() {
        return lastAtRev;
    }

    public void setLastAtRev(long lastAtRev) {
        this.lastAtRev = lastAtRev;
    }
}
