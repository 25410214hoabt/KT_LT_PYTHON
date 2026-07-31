from django.db import models

# ==========================================
# 1. CÁC BẢNG KHÔNG CÓ KHÓA NGOẠI (BẢNG CHÍNH)
# ==========================================

class User(models.Model):
    user_id = models.AutoField(db_column='userID', primary_key=True)
    username = models.CharField(max_length=255)
    password = models.CharField(max_length=255)
    email = models.CharField(max_length=255, blank=True, null=True)
    phone_number = models.CharField(db_column='phoneNumber', max_length=20, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    ip_address = models.CharField(db_column='ipAddress', max_length=50, blank=True, null=True)
    is_active = models.BooleanField(db_column='isActive', blank=True, null=True)
    status = models.CharField(max_length=50, blank=True, null=True)
    created_date = models.DateTimeField(db_column='createdDate', auto_now_add=True, blank=True, null=True)
    updated_date = models.DateTimeField(db_column='updatedDate', auto_now=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'User'
        
    def __str__(self):
        return self.username


class Admin(models.Model):
    admin_id = models.AutoField(db_column='adminID', primary_key=True)
    username = models.CharField(max_length=255)
    password = models.CharField(max_length=255)
    email = models.CharField(max_length=255, blank=True, null=True)
    role = models.CharField(max_length=50, blank=True, null=True)
    created_date = models.DateTimeField(db_column='createdDate', auto_now_add=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Admin'

    def __str__(self):
        return self.username


class Tour(models.Model):
    tour_id = models.AutoField(db_column='tourID', primary_key=True)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, null=True)
    quantity = models.IntegerField(blank=True, null=True)
    price_adult = models.DecimalField(db_column='priceAdult', max_digits=18, decimal_places=2, blank=True, null=True)
    price_child = models.DecimalField(db_column='priceChild', max_digits=18, decimal_places=2, blank=True, null=True)
    destination = models.CharField(max_length=255, blank=True, null=True)
    availability = models.BooleanField(blank=True, null=True)
    itinerary = models.TextField(blank=True, null=True)
    start_date = models.DateField(db_column='startDate', blank=True, null=True)
    end_date = models.DateField(db_column='endDate', blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Tour'

    def __str__(self):
        return self.title


class Promotion(models.Model):
    promotion_id = models.CharField(db_column='promotionID', primary_key=True, max_length=50)
    description = models.TextField(blank=True, null=True)
    discount = models.DecimalField(max_digits=18, decimal_places=2, blank=True, null=True)
    start_date = models.DateField(db_column='startDate', blank=True, null=True)
    end_date = models.DateField(db_column='endDate', blank=True, null=True)
    quantity = models.IntegerField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Promotion'

    def __str__(self):
        return self.promotion_id


# ==========================================
# 2. CÁC BẢNG CÓ KHÓA NGOẠI (BẢNG PHỤ THUỘC)
# ==========================================

class Chat(models.Model):
    chat_id = models.AutoField(db_column='chatID', primary_key=True)
    user = models.ForeignKey(User, models.DO_NOTHING, db_column='userID', blank=True, null=True)
    admin = models.ForeignKey(Admin, models.DO_NOTHING, db_column='adminID', blank=True, null=True)
    messages = models.TextField(blank=True, null=True)
    read_status = models.BooleanField(db_column='readStatus', blank=True, null=True)
    created_date = models.DateTimeField(db_column='createdDate', auto_now_add=True, blank=True, null=True)
    ip_address = models.CharField(db_column='ipAddress', max_length=50, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Chat'


class History(models.Model):
    history_id = models.AutoField(db_column='historyID', primary_key=True)
    user = models.ForeignKey(User, models.DO_NOTHING, db_column='userID', blank=True, null=True)
    tour = models.ForeignKey(Tour, models.DO_NOTHING, db_column='tourID', blank=True, null=True)
    action_type = models.CharField(db_column='actionType', max_length=100, blank=True, null=True)
    timestamp = models.DateTimeField(auto_now_add=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'History'


class Images(models.Model):
    image_id = models.AutoField(db_column='imageID', primary_key=True)
    tour = models.ForeignKey(Tour, models.DO_NOTHING, db_column='tourID', blank=True, null=True)
    image_url = models.TextField(db_column='imageURL')
    description = models.TextField(blank=True, null=True)
    upload_date = models.DateTimeField(db_column='uploadDate', auto_now_add=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Images'


class Booking(models.Model):
    booking_id = models.AutoField(db_column='bookingID', primary_key=True)
    tour = models.ForeignKey(Tour, models.DO_NOTHING, db_column='tourID', blank=True, null=True)
    user = models.ForeignKey(User, models.DO_NOTHING, db_column='userID', blank=True, null=True)
    promotion = models.ForeignKey(Promotion, models.DO_NOTHING, db_column='promotionID', blank=True, null=True)
    booking_date = models.DateTimeField(db_column='bookingDate', auto_now_add=True, blank=True, null=True)
    num_adults = models.IntegerField(db_column='numAdults', blank=True, null=True)
    num_children = models.IntegerField(db_column='numChildren', blank=True, null=True)
    total_price = models.DecimalField(db_column='totalPrice', max_digits=18, decimal_places=2, blank=True, null=True)
    payment_status = models.CharField(db_column='paymentStatus', max_length=50, blank=True, null=True)
    booking_status = models.CharField(db_column='bookingStatus', max_length=50, blank=True, null=True)
    special_requests = models.TextField(db_column='specialRequests', blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Booking'


class Review(models.Model):
    review_id = models.AutoField(db_column='reviewID', primary_key=True)
    tour = models.ForeignKey(Tour, models.DO_NOTHING, db_column='tourID', blank=True, null=True)
    user = models.ForeignKey(User, models.DO_NOTHING, db_column='userID', blank=True, null=True)
    booking = models.ForeignKey(Booking, models.DO_NOTHING, db_column='bookingID', blank=True, null=True)
    rating = models.IntegerField(blank=True, null=True)
    comment = models.TextField(blank=True, null=True)
    timestamp = models.DateTimeField(auto_now_add=True, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Review'


class Invoice(models.Model):
    invoice_id = models.CharField(db_column='invoiceID', primary_key=True, max_length=50)
    booking = models.ForeignKey(Booking, models.DO_NOTHING, db_column='bookingID', blank=True, null=True)
    amount = models.DecimalField(max_digits=18, decimal_places=2, blank=True, null=True)
    date_issued = models.DateTimeField(db_column='dateIssued', auto_now_add=True, blank=True, null=True)
    details = models.TextField(blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Invoice'


class Checkout(models.Model):
    checkout_id = models.AutoField(db_column='checkoutID', primary_key=True)
    booking = models.ForeignKey(Booking, models.DO_NOTHING, db_column='bookingID', blank=True, null=True)
    payment_method = models.CharField(db_column='paymentMethod', max_length=50, blank=True, null=True)
    payment_date = models.DateTimeField(db_column='paymentDate', blank=True, null=True)
    amount = models.DecimalField(max_digits=18, decimal_places=2, blank=True, null=True)
    payment_status = models.CharField(db_column='paymentStatus', max_length=50, blank=True, null=True)
    transaction_id = models.CharField(db_column='transactionID', max_length=100, blank=True, null=True)

    class Meta:
        managed = False
        db_table = 'Checkout'