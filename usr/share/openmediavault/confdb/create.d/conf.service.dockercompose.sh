#!/bin/sh
set -e
. /etc/default/openmediavault
. /usr/share/openmediavault/scripts/helper-functions
path="/config/services/dockercompose"

old="/config/services/docker"
if ! omv_config_exists "${path}"; then
    omv_config_add_node "/config/services" "dockercompose"
fi

add() {
    if ! omv_config_exists "${path}/$1"; then
        value="$2"
        if omv_config_exists "${old}/$1"; then
            value="$(omv_config_get "${old}/$1")"
        fi
        omv_config_add_key "${path}" "$1" "${value}"
    fi
}

add sharedfolderref ""
add backupenable "0"
add backupfrequency "daily"
add backuphour "3"
add backupminute "0"
add backupweekday "0"
add backupmonthday "1"
add backupcronminute "0"
add backupeverynminute "0"
add backupcronhour "3"
add backupeverynhour "0"
add backupcrondayofmonth "*"
add backupeveryndayofmonth "0"
add backupcronmonth "*"
add backupcrondayofweek "*"
add backupsharedfolderref ""
add backupsubpath ""
add backupstop "0"
add backupdelete "0"
add pruneenable "0"
add prunefrequency "weekly"
add prunehour "4"
add pruneminute "0"
add pruneweekday "0"
add prunemonthday "1"
add prunecronminute "0"
add pruneeverynminute "0"
add prunecronhour "4"
add pruneeverynhour "0"
add prunecrondayofmonth "*"
add pruneeveryndayofmonth "0"
add prunecronmonth "*"
add prunecrondayofweek "*"
add prunecontainers "0"
add pruneimages "dangling"
add prunenetworks "0"
add prunevolumes "none"
add prunebuildcache "0"
add backupmntentref ""
add backupreldir ""
add backuppath ""
add backupimages "0"
add backupkeep "2"
add backupvolumes "1"

exit 0
