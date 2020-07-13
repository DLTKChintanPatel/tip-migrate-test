// LINT_TAG 3118C1B9F14EB8184520E006507268E224F7496A953F7D19F8782C430B5E1C5D
package com.tiptech.tipqaservices.dto.helper;

import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;

import java.util.ArrayList;
import java.util.List;

public class AttachmentManager {

    private List<AttachmentResponseDTO> attachments;
    private List<String> nameList;

    public AttachmentManager() {
        attachments = new ArrayList<>();
        nameList = new ArrayList<>();
    }

    public void addAttachment(AttachmentResponseDTO attach) {
        String newName = attach.getFilename();
        String base = "";
        String ext = "";
        int idx = newName.lastIndexOf('.');
        if (idx > -1) {
            ext = newName.substring(idx + 1);
            base = newName.substring(0, idx);
        } else {
            base = newName;
        }
        int ver = 1;
        while ( nameList.contains(newName)) {
            // increment filename
            newName = base + "(" + Integer.toString(ver) + ")" + (ext.length() > 0 ? "." + ext : "");
            ver++;
        }
        attachments.add(attach);
        attach.setIndex(attachments.size() - 1);
        nameList.add(newName);
    }

    public String getNewName(int idx) {
        String result = null;
        if (idx < nameList.size()) {
            result = nameList.get(idx);
        }
        return result;
    }

    public AttachmentResponseDTO getAttachment(int idx) {
        AttachmentResponseDTO result = null;
        if (idx < attachments.size()) {
            result = attachments.get(idx);
        }
        return result;
    }

    public int size() {
        return nameList.size();
    }

}
