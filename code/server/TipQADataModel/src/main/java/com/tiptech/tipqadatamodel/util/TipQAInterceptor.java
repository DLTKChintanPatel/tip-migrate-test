// LINT_TAG 623CF0F8B6FD3E6D8ED743CB1703A7A57D763065BE11032F1219202358B94B24
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.util;

/**
 *
 * @author tab
 */
public class TipQAInterceptor extends org.hibernate.EmptyInterceptor {
    TipQAInterceptor() {
        System.out.println("INITIALIZING");
    }
//    
//    @Override
//    public boolean onLoad(Object entity, Serializable id, Object[] state, String[] propertyNames, Type[] types) {
//        boolean found = false;
//        if(entity != null && entity instanceof DomainBase) {
//            StringBuilder builder = new StringBuilder(2048);
//            for(int i = 0; i < propertyNames.length; i++) {
//                String propertyName = propertyNames[i].toLowerCase();
//                if(propertyName.startsWith("part") || propertyName.startsWith("pn")) {
//                    System.out.println("THIS SHOULD BE THE FIELD: " + propertyName);
//                    synchronized(ExportLicensePartsInfo.getInstance()) {
//                        Map<String, ExportLicensePartInfo> exportLicensePartsInfo = ExportLicensePartsInfo.getInstance().getExportLicensePartsInfo();
//                        if(state[i] != null && state[i] instanceof String) {
//                            ExportLicensePartInfo info = exportLicensePartsInfo.get((String)state[i]);
//                            if(info != null) {
//                                DomainBase domainBase = (DomainBase)entity;
//                                domainBase.setPartIsProprietary(info.getProprietary());
//                                domainBase.setPartHasCountryCode(info.getCountryCode());
//                                domainBase.setPartHasCountryCodeRestrictions(info.getIsCountryCodeRestricted());
//                                System.out.println("GOT PART FIELD: " + propertyNames[i] + " part: " + (String)state[i] + " partIsProprietary: " + info.getProprietary() + " countryCode: " + info.getCountryCode() + " isCountryCodeRestricted: " + info.getIsCountryCodeRestricted());
//                                found = true;
//                            } else {
//                                System.out.println("GOT PART FIELD: " + propertyNames[i] + " part: " + (String)state[i] + " no data available ");
//                            }
//                        } else if(state[i] != null) {
//                            System.out.println("GOT PART FIELD: " + propertyNames[i] + " non-string value: " + state[i].toString());
//                        } else {
//                            System.out.println("GOT PART FIELD: " + propertyNames[i] + " non-string value: null");
//                        }
//                    }
//                }
//            }
//            if(true) {
//                builder.append("Row with part: class: ");
//                builder.append(entity.getClass().getName());
//                builder.append(" fields:");
//                for (int i = 0; i < propertyNames.length; i++) {
//                    builder.append(" ");
//                    builder.append(propertyNames[i]);
//                    builder.append(": ");
//                    if (state[i] != null) {
//                        builder.append(state[i].toString());
//                    } else {
//                        builder.append("null");
//                    }
//                }
//                System.out.println(builder.toString());
//            }
//            if(!found) {
//                DomainBase domainBase = (DomainBase) entity;
//                domainBase.setPartIsProprietary(false);
//                domainBase.setPartHasCountryCode(null);
//                domainBase.setPartHasCountryCodeRestrictions(false);
//            }
//        } else {
//            System.out.println("NOT AN INSTANCE OF DomainBase");
//        }
//        return true;
//    }
}
