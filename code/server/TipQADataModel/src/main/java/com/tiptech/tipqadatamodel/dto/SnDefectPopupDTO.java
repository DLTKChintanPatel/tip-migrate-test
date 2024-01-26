//Matthew P. Menze, Saturn Systems - 2016
package com.tiptech.tipqadatamodel.dto;

public class SnDefectPopupDTO {
    
    private Byte chamber;
    private String testSet;
    private Byte system;
    private String station;
    private Byte channel;
    private String cycle;
    private String temp;
    private String voltage;
    private String vib;
    private long snsn;
    private String businessUnit;
    private String notes;

    public Byte getChamber() {
        return chamber;
    }

    public void setChamber(Byte chamber) {
        this.chamber = chamber;
    }

    public String getTestSet() {
        return testSet;
    }

    public void setTestSet(String testSet) {
        this.testSet = testSet;
    }

    public Byte getSystem() {
        return system;
    }

    public void setSystem(Byte system) {
        this.system = system;
    }

    public String getStation() {
        return station;
    }

    public void setStation(String station) {
        this.station = station;
    }

    public Byte getChannel() {
        return channel;
    }

    public void setChannel(Byte channel) {
        this.channel = channel;
    }

    public String getCycle() {
        return cycle;
    }

    public void setCycle(String cycle) {
        this.cycle = cycle;
    }

    public String getTemp() {
        return temp;
    }

    public void setTemp(String temp) {
        this.temp = temp;
    }

    public String getVoltage() {
        return voltage;
    }

    public void setVoltage(String voltage) {
        this.voltage = voltage;
    }

    public String getVib() {
        return vib;
    }

    public void setVib(String vib) {
        this.vib = vib;
    }

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
    
}
