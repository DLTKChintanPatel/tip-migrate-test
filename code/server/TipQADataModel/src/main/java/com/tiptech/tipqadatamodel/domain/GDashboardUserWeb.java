package com.tiptech.tipqadatamodel.domain;

import java.io.Serializable;

public class GDashboardUserWeb implements Serializable {
	private long gDashboardUserWebPK;
	private String loginId;
	private String buisnessUnit;
	private long itemId;
	private long displayOrder;
	private String emailOnAlertHigh;
	private String emailOnAlertLow;
	private String emailSent;

	public long getgDashboardUserWebPK() {
		return gDashboardUserWebPK;
	}

	public void setgDashboardUserWebPK(long gDashboardUserWebPK) {
		this.gDashboardUserWebPK = gDashboardUserWebPK;
	}

	public String getLoginId() {
		return loginId;
	}

	public void setLoginId(String loginId) {
		this.loginId = loginId;
	}

	public String getBuisnessUnit() {
		return buisnessUnit;
	}

	public void setBuisnessUnit(String buisnessUnit) {
		this.buisnessUnit = buisnessUnit;
	}

	public long getItemId() {
		return itemId;
	}

	public void setItemId(long itemId) {
		this.itemId = itemId;
	}

	public long getDisplayOrder() {
		return displayOrder;
	}

	public void setDisplayOrder(long displayOrder) {
		this.displayOrder = displayOrder;
	}

	public String getEmailOnAlertHigh() {
		return emailOnAlertHigh;
	}

	public void setEmailOnAlertHigh(String emailOnAlertHigh) {
		this.emailOnAlertHigh = emailOnAlertHigh;
	}

	public String getEmailOnAlertLow() {
		return emailOnAlertLow;
	}

	public void setEmailOnAlertLow(String emailOnAlertLow) {
		this.emailOnAlertLow = emailOnAlertLow;
	}

	public String getEmailSent() {
		return emailSent;
	}

	public void setEmailSent(String emailSent) {
		this.emailSent = emailSent;
	}
}
