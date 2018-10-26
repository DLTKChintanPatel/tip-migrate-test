// LINT_TAG 78948197A4D5C61511929CEB3B7FEE2FB02B91B413C9433935831C1F291D6A84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

import com.tiptech.tipqadatamodel.domain.DomainBase;
import com.tiptech.tipqadatamodel.domain.ExportLicensePartInfo;
import com.tiptech.tipqadatamodel.domain.ExportLicensePartsInfo;
import java.io.Serializable;
import java.util.Map;
import org.hibernate.type.Type;

/**
 *
 * @author tab
 */
public class TipQAInterceptor extends org.hibernate.EmptyInterceptor {
    TipQAInterceptor() {
        System.out.println("INITIALIZING");
    }
    
    @Override
    public boolean onLoad(Object entity, Serializable id, Object[] state, String[] propertyNames, Type[] types) {
        boolean found = false;
        if((DomainBase)entity != null) {
            StringBuilder builder = new StringBuilder(2048);
            for(int i = 0; i < propertyNames.length; i++) {
                if(propertyNames[i].toLowerCase().startsWith("part")) {
                    synchronized(ExportLicensePartsInfo.getInstance()) {
                        Map<String, ExportLicensePartInfo> exportLicensePartsInfo = ExportLicensePartsInfo.getInstance().getExportLicensePartsInfo();
                        if(state[i] != null && (String)state[i] != null) {
                            ExportLicensePartInfo info = exportLicensePartsInfo.get((String)state[i]);
                            if(info != null) {
                                DomainBase domainBase = (DomainBase)entity;
                                domainBase.setPartIsProprietary("T".equals(info.getProprietary()));
                                domainBase.setPartHasCountryCode(info.getCountryCode());
                                found = true;
                            }
                        }
                    }
                }
            }
            if(found) {
                builder.append("Row with part: class: ");
                builder.append(entity.getClass().getName());
                builder.append(" fields:");
                for (int i = 0; i < propertyNames.length; i++) {
                    builder.append(" ");
                    builder.append(propertyNames[i]);
                    builder.append(": ");
                    if (state[i] != null) {
                        builder.append(state[i].toString());
                    } else {
                        builder.append("null");
                    }
                }
                System.out.println(builder.toString());
            } else {
                DomainBase domainBase = (DomainBase) entity;
                domainBase.setPartIsProprietary(false);
                domainBase.setPartHasCountryCode(null);
            }
        }
        return true;
    }
}
