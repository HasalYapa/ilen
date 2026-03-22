'use client';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import FeedbackModal from '@/components/ui/feedback-modal';

export default function FeedbackPopover() {
	const [isModalOpen, setIsModalOpen] = useState(false);

	return (
		<>
			<Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>
				Give Feedback
			</Button>
			<FeedbackModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
		</>
	);
}
