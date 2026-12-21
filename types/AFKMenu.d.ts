type AFKMenu = ScreenGui & {
	Frame: Frame & {
		Frame: Frame & {
			TextLabel2: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
			};
			TextLabel1: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
			};
			TextLabel: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
		};
		Content: Frame & {
			Container: Frame & {
				StartedWith: Frame & {
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
						UIGradient: UIGradient;
					};
					Bar: Frame & {
						Count: TextLabel & {
							UITextSizeConstraint: UITextSizeConstraint;
							UIStroke: UIStroke;
							UIGradient: UIGradient;
						};
						UICorner: UICorner;
						Lesb: Frame & {
							UICorner: UICorner;
							UIStroke: UIStroke;
							UIGradient: UIGradient;
							Dark: Frame & {
								UICorner: UICorner;
							};
						};
						UIStroke: UIStroke;
						ImageLabel: ImageLabel;
					};
				};
				Recieved: Frame & {
					Lbl: TextLabel & {
						UITextSizeConstraint: UITextSizeConstraint;
						UIStroke: UIStroke;
						UIGradient: UIGradient;
					};
					Bar: Frame & {
						Count: TextLabel & {
							UITextSizeConstraint: UITextSizeConstraint;
							UIStroke: UIStroke;
							UIGradient: UIGradient;
						};
						UICorner: UICorner;
						Lesb: Frame & {
							UICorner: UICorner;
							UIStroke: UIStroke;
							UIGradient: UIGradient;
							Dark: Frame & {
								UICorner: UICorner;
							};
						};
						UIStroke: UIStroke;
						ImageLabel: ImageLabel;
					};
				};
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIAspectRatioConstraint: UIAspectRatioConstraint;
			};
			Return: ImageButton & {
				UICorner: UICorner;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
				TextLabel: TextLabel & {
					UITextSizeConstraint: UITextSizeConstraint;
					UIStroke: UIStroke;
				};
			};
			TextLbl: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
			};
			TextLbl1: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
				UIGradient: UIGradient;
			};
			UIAspectRatioConstraint: UIAspectRatioConstraint;
			nextReward: TextLabel & {
				UITextSizeConstraint: UITextSizeConstraint;
				UIStroke: UIStroke;
			};
		};
		ImageLabel: ImageLabel;
	};
	UIAspectRatioConstraint: UIAspectRatioConstraint;
	UIScale: UIScale;
}
