package com.sagarsocrates.weddingai.invitation.entity;

import java.util.HashSet;
import java.util.Set;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.common.enums.InvitationStatus;
import com.sagarsocrates.weddingai.guest.entity.Guest;
import com.sagarsocrates.weddingai.rsvp.entity.Rsvp;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "invitations")
public class Invitation extends BaseEntity {

	@OneToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "guest_id", nullable = false, unique = true)
	private Guest guest;

	@Column(nullable = false)
	private String title;

	@Lob
	private String message;

	@Column(nullable = false)
	private String language;

	@Column(nullable = false)
	private String templateName;

	@Column(nullable = false)
	private Integer version;

	@Column(nullable = false)
	private boolean generatedByAI;

	@Column(nullable = false)
	private InvitationStatus status;

	@OneToMany(mappedBy = "invitation", fetch = FetchType.LAZY)
	private Set<InvitationEvent> invitationEvents = new HashSet<>();

	@OneToOne(mappedBy = "invitation", fetch = FetchType.LAZY)
	private Rsvp rsvp;
}
