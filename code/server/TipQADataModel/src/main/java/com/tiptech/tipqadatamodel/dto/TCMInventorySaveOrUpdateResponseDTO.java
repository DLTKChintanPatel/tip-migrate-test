// LINT_TAG 15EED81A82ACE6EC6244CE80A8322549C0400323BFAAFC6764222A047A0985C9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.TcmInventory;
import java.util.List;

/**
 *
 * @author rafiul
 */
public class TCMInventorySaveOrUpdateResponseDTO extends BaseDTO {
    private TcmInventory inventory;
    private String riLockedBy;
    private String fname;
    private String lname;
    private List<TcmInventory> inventoryList;

    public TCMInventorySaveOrUpdateResponseDTO() {
    }

    public TCMInventorySaveOrUpdateResponseDTO(TcmInventory inventory) {
        this.inventory = inventory;
    }

    public TcmInventory getInventory() {
        return inventory;
    }

    public void setInventory(TcmInventory inventory) {
        this.inventory = inventory;
    }

    public String getRiLockedBy() {
        return riLockedBy;
    }

    public void setRiLockedBy(String riLockedBy) {
        this.riLockedBy = riLockedBy;
    }

    public String getFname() {
        return fname;
    }

    public void setFname(String fname) {
        this.fname = fname;
    }

    public String getLname() {
        return lname;
    }

    public void setLname(String lname) {
        this.lname = lname;
    }

    public List<TcmInventory> getInventoryList() {
        return inventoryList;
    }

    public void setInventoryList(List<TcmInventory> inventoryList) {
        this.inventoryList = inventoryList;
    }

}
