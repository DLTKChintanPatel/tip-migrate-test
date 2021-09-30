// LINT_TAG 507DB505632B9F4D448DFB72060CADB37AAC8F3A8DE40C2496FBC2D6CA70A8C2
package com.tiptech.dbupdaterapplication.entities;

import com.tiptech.tipqadatamodel.dto.TimeZoneInfo;
import com.tiptech.tipqadatamodel.util.DateUtils;

import javax.swing.JComboBox;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JOptionPane;
import javax.swing.JPanel;
import java.awt.GridLayout;
import java.util.List;
import java.util.stream.Collectors;

public class TimeZoneSelectModal extends JFrame {
    private static JComboBox timeZoneDropdownList;
    private static DateUtils dateUtils = new DateUtils();
    private static List<TimeZoneInfo> timeZoneInfoList;

    public static String showModal(String currentOffset) {
        initiateDropDownList();
        JLabel label = new JLabel("ALl business Units will be updated with selected Timezone.\n Please select your timezone");
        JPanel panel = new JPanel(new GridLayout(2, 1));
        panel.add(label);
        panel.add(timeZoneDropdownList);
        TimeZoneInfo currentSelectedTimeZone = timeZoneInfoList.stream().
                filter(timeZoneInfo -> timeZoneInfo.getOffset().equals(currentOffset))
                .findFirst()
                .get();
        timeZoneDropdownList.setSelectedItem(currentSelectedTimeZone.getLabel());
        JOptionPane.showConfirmDialog(null, panel, "Select Time Zone",
                JOptionPane.CLOSED_OPTION, JOptionPane.PLAIN_MESSAGE);
        int selectedIndex = timeZoneDropdownList.getSelectedIndex();
        return timeZoneInfoList.get(selectedIndex).getZoneId();
    }

    private static void initiateDropDownList() {
        timeZoneInfoList = dateUtils.getAllTimeZoneList();
        timeZoneInfoList.sort(TimeZoneInfo.timeZoneInfoComparator);
        String [] timeZoneLabels = timeZoneInfoList.stream()
                .map(timeZoneInfo -> timeZoneInfo.getLabel())
                .collect(Collectors.toList())
                .toArray(new String[0]);
        timeZoneDropdownList = new JComboBox(timeZoneLabels);
    }
}
