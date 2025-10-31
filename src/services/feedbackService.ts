import Feedback from '../models/Feedback';

class FeedbackService {
    async submitFeedback(feedbackData: { feedbackId: string; college?: string; category: string; message: string; rating: number }) {
        const feedback = new Feedback(feedbackData);
        await feedback.save();
        return feedback;
    }

    async getAllFeedback() {
        return await Feedback.find({});
    }

    async getFeedbackById(feedbackId: string) {
        return await Feedback.findById(feedbackId);
    }

    async deleteFeedback(feedbackId: string) {
        return await Feedback.findByIdAndDelete(feedbackId);
    }
}

export default new FeedbackService();