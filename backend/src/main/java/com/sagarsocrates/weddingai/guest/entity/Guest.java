package com.sagarsocrates.weddingai.guest.entity;

import java.util.UUID;

import com.sagarsocrates.weddingai.common.entity.BaseEntitiy;
import com.sagarsocrates.weddingai.common.enums.GuestRelationship;
import com.sagarsocrates.weddingai.common.enums.GuestSide;
import com.sagarsocrates.weddingai.invitation.entity.Invitation;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "guests")
public class Guest extends BaseEntitiy {

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "wedding_id", nullable = false)
    private Wedding wedding;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "guest_group_id", nullable = false)
    private GuestGroup guestGroup;

    @Column(nullable = false)
    private String firstName;

    private String lastName;

    private String nickname;

    @Column(nullable = false)
    private String phone;

    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GuestRelationship relationship;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GuestSide side;

    @Column(nullable = false)
    private String preferredLanguage;

    @Lob
    private String notes;

    @Column(nullable = false, unique = true)
    private UUID invitationToken;

    @OneToOne(mappedBy = "guest", fetch = FetchType.LAZY)
    private Invitation invitation;
}