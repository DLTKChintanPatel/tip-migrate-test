// LINT_TAG 6EE2401CCF3598A9F5E918143E00375288B5DDD118B98D0E70E3F52523B53A6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package active.directory.demo;

import javax.naming.directory.Attributes;

/**
 *
 * @author CSD5601
 * Used to represent a User in Active Directory
 */
public class User {
    
        private String displayname;
        private String manager;
        /*
        private String userPrincipal;
        private String commonName;
        private String canonicalName;
        private String userAccountControl;
        private String accountExpires;
        private String samAccountName;        
        private String distinguishedName;
        */
        public User(Attributes attr) throws javax.naming.NamingException {
            /*
            samAccountName = (String) attr.get("samAccountName").get();
            //userPrincipal = (String) attr.get("userPrincipalName").get();
            commonName = (String) attr.get("cn").get();
            distinguishedName = (String) attr.get("distinguishedName").get();
            canonicalName=(String) attr.get("canonicalName").get();
            userAccountControl=(String) attr.get("userAccountControl").get();
            accountExpires=(String) attr.get("accountExpires").get();
           */
            manager=(String) attr.get("manager").get();
            displayname=(String) attr.get("displayname").get();
 
        }
       public void showUserDetails(){
           
              
             String[] managerInformation=manager.split("[=,]");
             System.out.println("Manager Name: "+managerInformation[1]);             
             System.out.println("Employee Name: "+displayname);
       }
 
       /*
        public String getUserPrincipal(){
            return userPrincipal;
        }
 
        public String getCommonName(){
            return commonName;
        }
 
        public String getDistinguishedName(){
            return distinguishedName;
        }
 
        public String toString(){
            return getDistinguishedName();
        }

    public String getCanonicalName() {
        return canonicalName;
    }

    public void setCanonicalName(String canonicalName) {
        this.canonicalName = canonicalName;
    }

    public String getUserAccountControl() {
        return userAccountControl;
    }

    public void setUserAccountControl(String userAccountControl) {
        this.userAccountControl = userAccountControl;
    }

    public String getAccountExpires() {
        return accountExpires;
    }

    public void setAccountExpires(String accountExpires) {
        this.accountExpires = accountExpires;
    }

    public String getSamAccountName() {
        return samAccountName;
    }

    public void setSamAccountName(String samAccountName) {
        this.samAccountName = samAccountName;
    }
      
    public String getManager() {
        return manager;
    }

    public void setManager(String manager) {
        this.manager = manager;
    }
   */
 }
