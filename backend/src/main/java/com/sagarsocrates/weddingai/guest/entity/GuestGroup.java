package com.sagarsocrates.weddingai.guest.entity;

import java.util.HashSet;
import java.util.Set;

import com.sagarsocrates.weddingai.common.entity.BaseEntity;
import com.sagarsocrates.weddingai.wedding.entity.Wedding;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "guest_groups")
public class GuestGroup extends BaseEntity {

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "wedding_id", nullable = false)
	private Wedding wedding;

	@Column(nullable = false)
	private String name;

	@OneToMany(mappedBy = "guestGroup", fetch = FetchType.LAZY)
	private Set<Guest> guests = new HashSet<>();
}
